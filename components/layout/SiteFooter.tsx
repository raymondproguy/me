import Link from "next/link";
import { siteConfig, socialLinks, footerLinks } from "@/data/site.config";
import { SocialIcon } from "@/components/ui/SocialIcon";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-(--color-border)">
      <div className="mx-auto max-w-5xl px-5 py-14 sm:px-8">
        <div className="grid gap-10 sm:grid-cols-2 md:grid-cols-4">
          <div className="md:col-span-2">
            <p className="font-(family-name:--font-serif) text-lg text-(--color-fg)">{siteConfig.name}</p>
            <p className="mt-2 max-w-xs text-sm text-(--color-fg-muted)">{siteConfig.tagline}</p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Link
                href={`mailto:${siteConfig.email}`}
                aria-label="Email"
                className="flex h-8 w-8 items-center justify-center rounded-md border border-(--color-border) text-(--color-fg-muted) transition-colors hover:border-(--color-border-strong) hover:text-(--color-fg)"
              >
                <SocialIcon id="email" className="h-4 w-4" />
              </Link>
              {socialLinks
                .filter((l) => l.url)
                .map((l) => (
                  <Link
                    key={l.id}
                    href={l.url!}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={l.label}
                    className="flex h-8 w-8 items-center justify-center rounded-md border border-(--color-border) text-(--color-fg-muted) transition-colors hover:border-(--color-border-strong) hover:text-(--color-fg)"
                  >
                    <SocialIcon id={l.id} className="h-4 w-4" />
                  </Link>
                ))}
            </div>
          </div>

          <FooterColumn title="Site" links={footerLinks.site} />
          <FooterColumn title="CrydenSync" links={footerLinks.crydensync} />
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-(--color-border) pt-6 text-xs text-(--color-fg-faint) sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {siteConfig.name}
          </p>
          <p>Founder of CrydenSync</p>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({ title, links }: { title: string; links: { label: string; href: string }[] }) {
  return (
    <div>
      <p className="text-xs font-medium tracking-wide text-(--color-fg-faint) uppercase">{title}</p>
      <ul className="mt-4 space-y-2.5">
        {links.map((l) => (
          <li key={l.label}>
            <Link href={l.href} className="text-sm text-(--color-fg-muted) transition-colors hover:text-(--color-fg)">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
