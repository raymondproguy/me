import Link from "next/link";
import { Container } from "@/components/ui/primitives";

export default function NotFound() {
  return (
    <Container className="flex min-h-[60vh] flex-col items-start justify-center py-20">
      <p className="font-(family-name:--font-mono) text-sm text-(--color-fg-faint)">404</p>
      <h1 className="mt-3 font-(family-name:--font-serif) text-3xl text-(--color-fg) sm:text-4xl">
        Nothing built here yet
      </h1>
      <p className="mt-3 max-w-md text-(--color-fg-muted)">
        This page doesn&apos;t exist, or it moved. Try the workshop, the journal, or head back home.
      </p>
      <div className="mt-6 flex flex-wrap gap-3">
        <Link
          href="/"
          className="rounded-md bg-(--color-fg) px-4 py-2 text-sm font-medium text-(--color-bg) hover:bg-(--color-accent-fg)"
        >
          Back home
        </Link>
        <Link
          href="/projects"
          className="rounded-md border border-(--color-border-strong) px-4 py-2 text-sm text-(--color-fg) hover:border-(--color-accent) hover:text-(--color-accent)"
        >
          Workshop
        </Link>
      </div>
    </Container>
  );
}
