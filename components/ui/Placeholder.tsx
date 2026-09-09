import Image from "next/image";
import clsx from "clsx";

type PlaceholderKind = "profile" | "cover" | "project" | "logo" | "post" | "og";

const LABELS: Record<PlaceholderKind, string> = {
  profile: "Profile photo",
  cover: "Cover image",
  project: "Project screenshot",
  logo: "Logo",
  post: "Post image",
  og: "Social preview image",
};

const PATHS: Record<PlaceholderKind, string> = {
  profile: "public/images/profile/",
  cover: "public/images/cover/",
  project: "public/images/projects/",
  logo: "public/images/projects/",
  post: "public/images/posts/",
  og: "public/images/og/",
};

/**
 * Renders a real image when `src` is provided, otherwise renders an
 * intentional, labeled placeholder so the layout never looks broken.
 *
 * To replace: drop a file in the folder shown on the placeholder and
 * set the corresponding `image` / `logo` / `screenshot` field in the
 * matching content or config file.
 */
export function Placeholder({
  src,
  alt,
  kind,
  className,
  rounded = "rounded-lg",
  fill = true,
  sizes,
}: {
  src?: string | null;
  alt: string;
  kind: PlaceholderKind;
  className?: string;
  rounded?: string;
  fill?: boolean;
  sizes?: string;
}) {
  if (src) {
    return (
      <div className={clsx("relative overflow-hidden", rounded, className)}>
        <Image
          src={src}
          alt={alt}
          fill={fill}
          sizes={sizes ?? "100vw"}
          className="object-cover"
        />
      </div>
    );
  }

  return (
    <div
      className={clsx(
        "relative overflow-hidden border border-(--color-border) bg-(--color-bg-raised)",
        rounded,
        className
      )}
      role="img"
      aria-label={`${alt} (placeholder, not yet added)`}
    >
      <div
        className="absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(135deg, var(--color-border) 0, var(--color-border) 1px, transparent 1px, transparent 14px)",
        }}
        aria-hidden
      />
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-1.5 px-4 text-center">
        <PlaceholderIcon kind={kind} />
        <span className="text-xs font-medium text-(--color-fg-muted)">{LABELS[kind]}</span>
        <span className="hidden text-[11px] text-(--color-fg-faint) sm:block">{PATHS[kind]}</span>
      </div>
    </div>
  );
}

function PlaceholderIcon({ kind }: { kind: PlaceholderKind }) {
  const common = "h-5 w-5 text-(--color-fg-faint)";
  if (kind === "profile") {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={common} aria-hidden>
        <circle cx="12" cy="8" r="3.5" stroke="currentColor" strokeWidth="1.5" />
        <path d="M4.5 20c1.5-4 4.5-6 7.5-6s6 2 7.5 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" fill="none" className={common} aria-hidden>
      <rect x="3" y="4.5" width="18" height="15" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="8.5" cy="10" r="1.5" stroke="currentColor" strokeWidth="1.5" />
      <path d="M3 16l5-4 4 3 3-2.5 6 5" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
    </svg>
  );
}
