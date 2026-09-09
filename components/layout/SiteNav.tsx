"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import clsx from "clsx";
import { navLinks, siteConfig } from "@/data/site.config";
import { CommandPalette } from "./CommandPalette";

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(href + "/");
}

export function SiteNav() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen(true);
      }
      if (e.key === "Escape") setPaletteOpen(false);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-(--color-border) bg-(--color-bg)/85 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-5 sm:px-8">
        <Link href="/" className="font-(family-name:--font-serif) text-lg text-(--color-fg)">
          {siteConfig.shortName}
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={isActive(pathname, link.href) ? "page" : undefined}
              className={clsx(
                "rounded-md px-3 py-2 text-sm transition-colors duration-150",
                isActive(pathname, link.href)
                  ? "text-(--color-fg)"
                  : "text-(--color-fg-muted) hover:text-(--color-fg)"
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setPaletteOpen(true)}
            className="hidden items-center gap-2 rounded-md border border-(--color-border) px-3 py-1.5 text-xs text-(--color-fg-faint) transition-colors hover:border-(--color-border-strong) hover:text-(--color-fg-muted) md:flex"
          >
            <span>Search</span>
            <kbd className="rounded border border-(--color-border) bg-(--color-bg-raised) px-1.5 py-0.5 font-(family-name:--font-mono) text-[10px]">
              ⌘K
            </kbd>
          </button>

          <button
            type="button"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            onClick={() => setMobileOpen((v) => !v)}
            className="flex h-9 w-9 items-center justify-center rounded-md border border-(--color-border) md:hidden"
          >
            <span className="relative block h-3 w-4">
              <span
                className={clsx(
                  "absolute left-0 h-px w-4 bg-(--color-fg) transition-transform duration-150",
                  mobileOpen ? "top-1.5 rotate-45" : "top-0"
                )}
              />
              <span
                className={clsx(
                  "absolute left-0 top-1.5 h-px w-4 bg-(--color-fg) transition-opacity duration-150",
                  mobileOpen && "opacity-0"
                )}
              />
              <span
                className={clsx(
                  "absolute left-0 h-px w-4 bg-(--color-fg) transition-transform duration-150",
                  mobileOpen ? "top-1.5 -rotate-45" : "top-3"
                )}
              />
            </span>
          </button>
        </div>
      </div>

      <div
        id="mobile-nav"
        className={clsx(
          "overflow-hidden border-t border-(--color-border) transition-[max-height] duration-200 ease-out md:hidden",
          mobileOpen ? "max-h-96" : "max-h-0 border-t-0"
        )}
      >
        <nav className="flex flex-col px-5 py-2" aria-label="Mobile">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className={clsx(
                "border-b border-(--color-border) py-3 text-base",
                isActive(pathname, link.href) ? "text-(--color-fg)" : "text-(--color-fg-muted)"
              )}
            >
              {link.label}
            </Link>
          ))}
          <Link href="/uses" onClick={() => setMobileOpen(false)} className="py-3 text-base text-(--color-fg-muted)">
            Uses
          </Link>
        </nav>
      </div>

      <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} />
    </header>
  );
}
