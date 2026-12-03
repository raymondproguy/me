import { getAllNotes } from "@/lib/content";
import { siteConfig } from "@/data/site.config";

export const dynamic = "force-static";

export async function GET() {
  const items = getAllNotes()
    .map(
      (n) => `
    <item>
      <title><![CDATA[${n.title}]]></title>
      <link>${siteConfig.url}/notes/${n.slug}</link>
      <guid>${siteConfig.url}/notes/${n.slug}</guid>
      <description><![CDATA[${n.excerpt}]]></description>
    </item>`
    )
    .join("");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>${siteConfig.name}: CrydenSync notes</title>
    <link>${siteConfig.url}/notes</link>
    <description>${siteConfig.description}</description>
    <language>en-us</language>
    ${items}
  </channel>
</rss>`;

  return new Response(xml, {
    headers: { "Content-Type": "application/rss+xml; charset=utf-8" },
  });
}
