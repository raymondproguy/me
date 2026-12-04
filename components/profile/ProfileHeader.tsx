import Link from "next/link";
import { siteConfig, socialLinks } from "@/data/site.config";
import { Avatar } from "@/components/ui/Avatar";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { getProfileImage } from "@/lib/profile";

export function ProfileHeader() {
  const photo = getProfileImage();

  return (
    <header className="relative overflow-hidden border-b border-(--color-border)">
      <div
        className="pointer-events-none absolute inset-0 opacity-60"
        style={{
          background:
            "radial-gradient(60% 80% at 85% 0%, rgba(198,139,79,0.13) 0%, rgba(198,139,79,0) 70%)",
        }}
        aria-hidden
      />
      <div className="relative mx-auto max-w-5xl px-5 pt-8 pb-8 sm:px-8 sm:pt-12 sm:pb-12">
        <div className="flex flex-col-reverse gap-8 sm:flex-row sm:items-center sm:justify-between">
          <div className="max-w-xl">
            <p className="inline-flex items-center gap-2 rounded-full border border-(--color-good)/30 bg-(--color-good)/10 px-3 py-1 text-xs font-medium text-(--color-good)">
              <span className="h-1.5 w-1.5 rounded-full bg-current" aria-hidden />
              {siteConfig.status}
            </p>
            <h1 className="mt-4 font-(family-name:--font-serif) text-4xl leading-tight text-(--color-fg) sm:text-5xl">
              {siteConfig.name}
            </h1>
            <p className="mt-1 font-(family-name:--font-mono) text-sm text-(--color-fg-faint)">
              @{siteConfig.nickname}
            </p>
            <p className="mt-3 text-lg text-(--color-fg-muted)">{siteConfig.identity}</p>
            <p className="mt-1 text-sm text-(--color-accent)">{siteConfig.role}</p>
            <p className="mt-1 text-sm text-(--color-fg-faint)">{siteConfig.location}</p>

            <div className="mt-5 flex flex-wrap gap-2.5">
              <Link
                href={`mailto:${siteConfig.email}`}
                className="inline-flex items-center gap-2 rounded-md bg-(--color-fg) px-4 py-2 text-sm font-medium text-(--color-bg) transition-colors hover:bg-(--color-accent-fg)"
              >
                <SocialIcon id="email" className="h-4 w-4" />
                Email me
              </Link>
              {socialLinks
                .filter((l) => l.url)
                .map((l) => (
                  <Link
                    key={l.id}
                    href={l.url!}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-md border border-(--color-border-strong) px-4 py-2 text-sm text-(--color-fg) transition-colors hover:border-(--color-accent) hover:text-(--color-accent)"
                  >
                    <SocialIcon id={l.id} className="h-4 w-4" />
                    {l.label}
                  </Link>
                ))}
            </div>
          </div>

          <Avatar src={photo} name={siteConfig.name} className="h-28 w-28 shrink-0 sm:h-40 sm:w-40" sizes="160px" />
        </div>
      </div>
    </header>
  );
}
