import Image from "next/image";
import clsx from "clsx";

/**
 * Round profile photo. Falls back to initials until a photo exists in
 * public/images/profile/ (see lib/profile.ts). No stock or generated imagery.
 */
export function Avatar({
  src,
  name,
  className,
  sizes = "112px",
}: {
  src: string | null;
  name: string;
  className?: string;
  sizes?: string;
}) {
  if (src) {
    return (
      <div className={clsx("relative overflow-hidden rounded-full ring-1 ring-(--color-border-strong)", className)}>
        <Image src={src} alt={name} fill sizes={sizes} priority className="object-cover" />
      </div>
    );
  }

  const initials = name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <div
      role="img"
      aria-label={name}
      className={clsx(
        "flex items-center justify-center rounded-full bg-(--color-bg-raised-2) font-(family-name:--font-serif) text-(--color-accent) ring-1 ring-(--color-border-strong)",
        className
      )}
    >
      <span className="text-3xl">{initials}</span>
    </div>
  );
}
