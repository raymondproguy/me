import fs from "node:fs";
import path from "node:path";

const CANDIDATES = ["raymond.jpg", "raymond.jpeg", "raymond.png", "raymond.webp"];

/**
 * Returns the public path of the profile photo, or null if none has been added.
 * Drop a file named raymond.jpg (or .jpeg / .png / .webp) into
 * public/images/profile/ and it appears everywhere, with no code change.
 * Server-only (reads the filesystem at build/render time).
 */
export function getProfileImage(): string | null {
  const dir = path.join(process.cwd(), "public", "images", "profile");
  for (const name of CANDIDATES) {
    if (fs.existsSync(path.join(dir, name))) return `/images/profile/${name}`;
  }
  return null;
}
