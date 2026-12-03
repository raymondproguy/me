import type { TerminalDemo } from "@/data/demos";

/** A terminal window drawn in HTML and CSS: copyable text, no image file. */
export function Terminal({ demo }: { demo: TerminalDemo }) {
  return (
    <figure className="overflow-hidden rounded-xl border border-(--color-border-strong) bg-[#0d0d10] shadow-[0_20px_50px_-30px_rgba(0,0,0,0.9)]">
      <div className="flex items-center gap-2 border-b border-(--color-border) bg-[#131316] px-4 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-[#4a4a50]" aria-hidden />
        <span className="h-2.5 w-2.5 rounded-full bg-[#4a4a50]" aria-hidden />
        <span className="h-2.5 w-2.5 rounded-full bg-[#4a4a50]" aria-hidden />
        <span className="ml-2 truncate font-(family-name:--font-mono) text-xs text-(--color-fg-faint)">
          {demo.title}
        </span>
      </div>
      <pre
        className="overflow-x-auto px-4 py-4 font-(family-name:--font-mono) text-[12.5px] leading-6 sm:px-5 sm:text-[13px]"
        tabIndex={0}
        aria-label={demo.title}
      >
        <code>
          {demo.lines.map((line, i) => {
            if (line.kind === "gap") return <span key={i} className="block h-3" />;
            if (line.kind === "cmd") {
              const continued = line.text.startsWith("  ");
              return (
                <span key={i} className="block whitespace-pre text-(--color-fg)">
                  <span className="select-none text-(--color-accent)">{continued ? "  " : "$ "}</span>
                  {continued ? line.text.trimStart() : line.text}
                </span>
              );
            }
            if (line.kind === "note") {
              return (
                <span key={i} className="block whitespace-pre text-(--color-fg-faint)">
                  {line.text}
                </span>
              );
            }
            return (
              <span key={i} className="block whitespace-pre text-(--color-good)">
                {line.text}
              </span>
            );
          })}
        </code>
      </pre>
      <figcaption className="border-t border-(--color-border) px-4 py-2.5 text-xs text-(--color-fg-faint)">
        {demo.caption}
      </figcaption>
    </figure>
  );
}
