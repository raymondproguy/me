import clsx from "clsx";
import Link from "next/link";
import type { ReactNode } from "react";

export function Container({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={clsx("mx-auto w-full max-w-5xl px-5 sm:px-8", className)}>{children}</div>;
}

export function Section({
  className,
  children,
  id,
}: {
  className?: string;
  children: ReactNode;
  id?: string;
}) {
  return (
    <section id={id} className={clsx("py-9 sm:py-12", className)}>
      <Container>{children}</Container>
    </section>
  );
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="mb-3 flex items-center gap-2 text-xs font-medium tracking-[0.14em] text-(--color-fg-faint) uppercase">
      <span className="h-px w-4 bg-(--color-border-strong)" aria-hidden />
      {children}
    </p>
  );
}

export function Tag({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-full border border-(--color-border) bg-(--color-bg-raised) px-2.5 py-1 text-xs text-(--color-fg-muted)">
      {children}
    </span>
  );
}

const statusStyles: Record<string, string> = {
  Active: "text-(--color-good) border-(--color-good)/30 bg-(--color-good)/10",
  Maintained: "text-(--color-fg-muted) border-(--color-border-strong) bg-(--color-bg-raised)",
  Experimental: "text-(--color-warn) border-(--color-warn)/30 bg-(--color-warn)/10",
  Paused: "text-(--color-fg-faint) border-(--color-border) bg-(--color-bg-raised)",
  Archived: "text-(--color-fg-faint) border-(--color-border) bg-(--color-bg-raised)",
  Planned: "text-(--color-fg-faint) border-(--color-border) bg-(--color-bg-raised)",
};

export function StatusDot({ status }: { status: string }) {
  return (
    <span
      className={clsx(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium",
        statusStyles[status] ?? statusStyles.Maintained
      )}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current" aria-hidden />
      {status}
    </span>
  );
}

export function ButtonLink({
  href,
  children,
  variant = "primary",
  external,
  className,
}: {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  external?: boolean;
  className?: string;
}) {
  const base =
    "inline-flex items-center gap-2 rounded-md px-4 py-2 text-sm font-medium transition-colors duration-150";
  const styles = {
    primary: "bg-(--color-fg) text-(--color-bg) hover:bg-(--color-accent-fg)",
    secondary:
      "border border-(--color-border-strong) text-(--color-fg) hover:border-(--color-accent) hover:text-(--color-accent)",
    ghost: "text-(--color-fg-muted) hover:text-(--color-fg)",
  };
  const props = external ? { target: "_blank", rel: "noopener noreferrer" } : {};
  return (
    <Link href={href} className={clsx(base, styles[variant], className)} {...props}>
      {children}
    </Link>
  );
}

export function SectionHeading({
  title,
  description,
  action,
}: {
  title: string;
  description?: string;
  action?: ReactNode;
}) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
      <div>
        <h2 className="font-(family-name:--font-serif) text-2xl text-(--color-fg) sm:text-3xl">{title}</h2>
        {description && <p className="mt-1.5 max-w-xl text-(--color-fg-muted)">{description}</p>}
      </div>
      {action}
    </div>
  );
}
