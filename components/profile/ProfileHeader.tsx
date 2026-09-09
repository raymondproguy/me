import Link from "next/link";
import { siteConfig, socialLinks, crydenSyncLinks } from "@/data/site.config";
import { Placeholder } from "@/components/ui/Placeholder";
import { SocialIcon } from "@/components/ui/SocialIcon";

export function ProfileHeader() {
  return (
    <div>
      <Placeholder
        src={siteConfig.images.cover}
        alt="Cover image"
        kind="cover"
        rounded="rounded-none"
        className="h-40 w-full sm:h-56"
      />

      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <div className="-mt-12 sm:-mt-14">
          <Placeholder
            src={siteConfig.images.profile}
            alt={siteConfig.name}
            kind="profile"
            rounded="rounded-full"
            className="h-24 w-24 border-4 border-(--color-bg) sm:h-28 sm:w-28"
          />
        </div>

        <div className="mt-5">
          <h1 className="font-(family-name:--font-serif) text-3xl text-(--color-fg) sm:text-4xl">
            {siteConfig.name}
          </h1>
          <p className="mt-1.5 text-(--color-fg-muted)">{siteConfig.identity}</p>
          <p className="mt-0.5 text-sm text-(--color-accent)">{siteConfig.tagline}</p>
        </div>

        <div className="mt-5 flex flex-wrap gap-2.5">
          {socialLinks
            .filter((l) => l.url)
            .map((l) => (
              <Link
                key={l.id}
                href={l.url!}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 rounded-md border border-(--color-border) px-3 py-1.5 text-sm text-(--color-fg-muted) transition-colors hover:border-(--color-border-strong) hover:text-(--color-fg)"
              >
                <SocialIcon id={l.id} className="h-4 w-4" />
                {l.label}
              </Link>
            ))}
        </div>

        <div className="mt-4 flex flex-wrap gap-2.5">
          <Link
            href="/crydensync"
            className="flex items-center gap-2 rounded-md bg-(--color-bg-raised) px-3 py-1.5 text-sm text-(--color-fg) ring-1 ring-(--color-border-strong) transition-colors hover:ring-(--color-accent)"
          >
            CrydenSync Project
          </Link>
          {crydenSyncLinks
            .filter((l) => l.url)
            .map((l) => (
              <Link
                key={l.id}
                href={l.url!}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 rounded-md border border-(--color-border) px-3 py-1.5 text-sm text-(--color-fg-muted) transition-colors hover:border-(--color-border-strong) hover:text-(--color-fg)"
              >
                <SocialIcon id={l.id} className="h-4 w-4" />
                {l.label}
              </Link>
            ))}
        </div>
      </div>
    </div>
  );
}
