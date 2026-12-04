import type { Metadata } from "next";
import Link from "next/link";
import { Section, Eyebrow, StatusDot } from "@/components/ui/primitives";
import { Terminal } from "@/components/ui/Terminal";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { crydenSyncComponents, principles } from "@/data/crydensync";
import { csagDemo, csaxDemo } from "@/data/demos";
import { crydenSyncLinks } from "@/data/site.config";

export const metadata: Metadata = {
  title: "CrydenSync",
  description:
    "CrydenSync is open-source, vendor-free identity and authentication infrastructure: a Go engine, an HTTP API, an SDK, an admin CLI, a demo app and docs.",
};

const problems = [
  ["Auth gets rebuilt badly, again and again", "Signup, sessions, lockout and second factors are the same problem in every project."],
  ["Hosted auth means someone else owns your users", "CrydenSync runs on your own Postgres or SQLite, with no telemetry and no vendor to leave later."],
  ["Security footguns are on by default", "Timing-safe login, persistent lockout, auto-upgrading password hashes and credential-stuffing detection come built in."],
  ["Auth methods are fragmented", "TOTP, passkeys, magic links, OAuth and recovery codes share one second-factor flow."],
  ["Language lock-in", "The HTTP API gives a Python, Node or Ruby team the same engine without touching Go."],
  ["Ops without database access", "csax can manage a deployment through the API, so an operator never needs DATABASE_URL."],
] as const;

const honest = [
  "No independent security audit yet. There is extensive automated and integration testing, but it is not audit-level assurance.",
  "One maintainer, so a bus factor of one.",
  "No production track record at scale, and no SSO or SAML yet.",
  "Best fit today: Go teams that want embeddable auth, and self-hosters who want full control of their user data.",
];

export default function CrydenSyncPage() {
  return (
    <>
      <Section className="pt-8 sm:pt-10">
        <Eyebrow>Open source</Eyebrow>
        <h1 className="font-(family-name:--font-serif) text-3xl text-(--color-fg) sm:text-5xl">CrydenSync</h1>
        <p className="mt-3 max-w-2xl text-lg text-(--color-fg-muted)">
          The difference between renting your login system from a stranger&apos;s servers and actually owning it
          yourself.
        </p>
        <p className="mt-4 max-w-2xl text-(--color-fg-muted)">
          Open-source, vendor-free identity and authentication infrastructure. You host it, you hold the keys, and your
          users stay in your own database.
        </p>

        <div className="mt-6 flex flex-wrap gap-3">
          {crydenSyncLinks.map((l) => (
            <Link
              key={l.id + l.label}
              href={l.url ?? "#"}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-md border border-(--color-border-strong) px-4 py-2 text-sm text-(--color-fg) hover:border-(--color-accent) hover:text-(--color-accent)"
            >
              <SocialIcon id={l.id} className="h-4 w-4" />
              {l.label}
            </Link>
          ))}
          <Link href="/notes" className="px-2 py-2 text-sm text-(--color-fg-muted) hover:text-(--color-fg)">
            Read the notes →
          </Link>
        </div>
      </Section>

      <Section className="border-t border-(--color-border)">
        <h2 className="mb-6 text-xs font-medium tracking-[0.14em] text-(--color-fg-faint) uppercase">Principles</h2>
        <div className="grid gap-4 sm:grid-cols-3">
          {principles.map((p, i) => (
            <div key={p.title} className="rounded-lg border border-(--color-border) p-5">
              <p className="font-(family-name:--font-mono) text-xs text-(--color-accent)">0{i + 1}</p>
              <h3 className="mt-2 text-(--color-fg)">{p.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-(--color-fg-muted)">{p.body}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section className="border-t border-(--color-border)">
        <h2 className="mb-6 text-xs font-medium tracking-[0.14em] text-(--color-fg-faint) uppercase">
          The ecosystem
        </h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {crydenSyncComponents.map((c) => (
            <div key={c.name} className="flex flex-col rounded-lg border border-(--color-border) p-5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-xs tracking-wide text-(--color-fg-faint) uppercase">{c.kind}</p>
                  <h3 className="mt-1 text-(--color-fg)">{c.name}</h3>
                </div>
                <StatusDot status={c.status} />
              </div>
              <p className="mt-2.5 text-sm leading-relaxed text-(--color-fg-muted)">{c.description}</p>
              <div className="mt-auto flex gap-4 pt-3 text-sm">
                {c.slug && (
                  <Link href={`/projects/${c.slug}`} className="text-(--color-accent) hover:underline">
                    Details
                  </Link>
                )}
                {c.url ? (
                  <Link
                    href={c.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-(--color-fg-muted) hover:text-(--color-fg)"
                  >
                    {c.kind === "Docs" ? "Open docs" : "GitHub"} ↗
                  </Link>
                ) : (
                  <span className="text-xs text-(--color-fg-faint)">Not published yet</span>
                )}
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section className="border-t border-(--color-border)">
        <h2 className="mb-2 text-xs font-medium tracking-[0.14em] text-(--color-fg-faint) uppercase">In use</h2>
        <p className="mb-6 max-w-xl text-sm text-(--color-fg-muted)">
          The API and the admin CLI, from the commands in their READMEs.
        </p>
        <div className="grid gap-5 lg:grid-cols-2">
          <Terminal demo={csagDemo} />
          <Terminal demo={csaxDemo} />
        </div>
      </Section>

      <Section className="border-t border-(--color-border)">
        <h2 className="mb-6 text-xs font-medium tracking-[0.14em] text-(--color-fg-faint) uppercase">
          Problems it solves
        </h2>
        <ul className="grid gap-x-10 gap-y-6 sm:grid-cols-2">
          {problems.map(([title, body]) => (
            <li key={title}>
              <p className="text-(--color-fg)">{title}</p>
              <p className="mt-1 text-sm leading-relaxed text-(--color-fg-muted)">{body}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section className="border-t border-(--color-border)">
        <h2 className="mb-6 text-xs font-medium tracking-[0.14em] text-(--color-fg-faint) uppercase">
          Where it honestly stands
        </h2>
        <ul className="max-w-2xl space-y-3 text-(--color-fg-muted)">
          {honest.map((item) => (
            <li key={item} className="flex gap-3">
              <span className="mt-2.5 h-px w-3 shrink-0 bg-(--color-border-strong)" aria-hidden />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
