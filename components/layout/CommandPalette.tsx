"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import clsx from "clsx";

type Item = { label: string; href: string; hint?: string };

const items: Item[] = [
  { label: "Home", href: "/", hint: "Profile" },
  { label: "Workshop", href: "/projects", hint: "Projects" },
  { label: "Writing", href: "/writing", hint: "Articles" },
  { label: "CrydenSync", href: "/crydensync", hint: "Ecosystem" },
  { label: "CrydenSync Journal", href: "/posts", hint: "Build log" },
  { label: "Now", href: "/now", hint: "Currently" },
  { label: "Uses", href: "/uses", hint: "Setup" },
];

export function CommandPalette({ open, onClose }: { open: boolean; onClose: () => void }) {
  if (!open) return null;
  // Mounting fresh on every open gives each session its own state
  // without needing an effect to reset it.
  return <PaletteDialog onClose={onClose} />;
}

function PaletteDialog({ onClose }: { onClose: () => void }) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);

  const filtered = useMemo(() => {
    if (!query.trim()) return items;
    const q = query.toLowerCase();
    return items.filter((i) => i.label.toLowerCase().includes(q) || i.hint?.toLowerCase().includes(q));
  }, [query]);

  function go(href: string) {
    router.push(href);
    onClose();
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/60 px-4 pt-24 backdrop-blur-sm"
      onClick={onClose}
      role="presentation"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Command palette"
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md overflow-hidden rounded-lg border border-(--color-border-strong) bg-(--color-bg-raised) shadow-2xl"
      >
        <input
          autoFocus
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setActiveIndex(0);
          }}
          onKeyDown={(e) => {
            if (e.key === "ArrowDown") {
              e.preventDefault();
              setActiveIndex((i) => Math.min(i + 1, filtered.length - 1));
            } else if (e.key === "ArrowUp") {
              e.preventDefault();
              setActiveIndex((i) => Math.max(i - 1, 0));
            } else if (e.key === "Enter" && filtered[activeIndex]) {
              go(filtered[activeIndex].href);
            }
          }}
          placeholder="Jump to a page..."
          className="w-full border-b border-(--color-border) bg-transparent px-4 py-3.5 text-sm text-(--color-fg) outline-none placeholder:text-(--color-fg-faint)"
        />
        <ul className="max-h-72 overflow-y-auto py-1.5">
          {filtered.length === 0 && (
            <li className="px-4 py-3 text-sm text-(--color-fg-faint)">No matches</li>
          )}
          {filtered.map((item, index) => (
            <li key={item.href}>
              <button
                type="button"
                onClick={() => go(item.href)}
                onMouseEnter={() => setActiveIndex(index)}
                className={clsx(
                  "flex w-full items-center justify-between px-4 py-2.5 text-left text-sm",
                  index === activeIndex ? "bg-(--color-bg-raised-2) text-(--color-fg)" : "text-(--color-fg-muted)"
                )}
              >
                <span>{item.label}</span>
                {item.hint && <span className="text-xs text-(--color-fg-faint)">{item.hint}</span>}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
