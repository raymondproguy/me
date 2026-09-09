import type { SocialLink } from "@/data/site.config";

const common = {
  viewBox: "0 0 24 24",
  fill: "none" as const,
  xmlns: "http://www.w3.org/2000/svg",
};

export function SocialIcon({ id, className }: { id: SocialLink["id"]; className?: string }) {
  const props = { ...common, className, "aria-hidden": true as const };

  switch (id) {
    case "x":
      return (
        <svg {...props}>
          <path
            d="M4 4l7.2 9.6L4.4 20H6.6l6-6.6 4.6 6.6H20l-7.6-10L19 4h-2.2l-5.5 6-4.2-6H4z"
            fill="currentColor"
          />
        </svg>
      );
    case "github":
      return (
        <svg {...props}>
          <path
            d="M12 3a9 9 0 00-2.85 17.54c.45.08.62-.2.62-.44v-1.7c-2.53.55-3.06-1.09-3.06-1.09-.41-1.06-1-1.34-1-1.34-.83-.57.06-.56.06-.56.91.06 1.39.94 1.39.94.81 1.4 2.12 1 2.64.76.08-.6.32-1 .58-1.23-2.02-.23-4.15-1.01-4.15-4.5 0-1 .35-1.8.94-2.44-.1-.23-.41-1.17.09-2.44 0 0 .77-.25 2.5.94a8.6 8.6 0 014.55 0c1.73-1.19 2.5-.94 2.5-.94.5 1.27.19 2.21.1 2.44.58.64.93 1.45.93 2.44 0 3.5-2.13 4.27-4.16 4.5.33.29.62.85.62 1.72v2.55c0 .25.17.53.63.44A9 9 0 0012 3z"
            fill="currentColor"
          />
        </svg>
      );
    case "linkedin":
      return (
        <svg {...props}>
          <rect x="3.5" y="3.5" width="17" height="17" rx="2" stroke="currentColor" strokeWidth="1.5" />
          <path d="M7.5 10v6.2M7.5 7.7v.02" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          <path
            d="M11 16.2v-3.4c0-1.4.9-2.3 2-2.3s1.8.9 1.8 2.3v3.4"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <path d="M11 10.4v5.8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case "instagram":
      return (
        <svg {...props}>
          <rect x="3.5" y="3.5" width="17" height="17" rx="5" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="12" cy="12" r="3.6" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="16.8" cy="7.2" r="0.9" fill="currentColor" />
        </svg>
      );
    case "tiktok":
      return (
        <svg {...props}>
          <path
            d="M13.5 3.5c.4 1.9 1.7 3.1 3.6 3.3v2.4a6.4 6.4 0 01-3.6-1.1v6.2a4.7 4.7 0 11-4-4.66v2.5a2.3 2.3 0 102 2.28V3.5h2z"
            fill="currentColor"
          />
        </svg>
      );
    case "discord":
      return (
        <svg {...props}>
          <path
            d="M8 5.5c2.6-.9 5.4-.9 8 0M6.2 8c-2 3-2.7 6-2.4 9 1.7 1.3 3.3 2 4.9 2.3l.9-1.5M17.8 8c2 3 2.7 6 2.4 9-1.7 1.3-3.3 2-4.9 2.3l-.9-1.5"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <path d="M6.2 8c1.7-1.4 3.7-2 5.8-2s4.1.6 5.8 2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="9.2" cy="13.3" r="1.1" fill="currentColor" />
          <circle cx="14.8" cy="13.3" r="1.1" fill="currentColor" />
        </svg>
      );
    case "docs":
      return (
        <svg {...props}>
          <path
            d="M6 4.5h9L19 8.5v11a1 1 0 01-1 1H6a1 1 0 01-1-1v-14a1 1 0 011-1z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path d="M9 12h6M9 15h6M9 9h2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case "email":
      return (
        <svg {...props}>
          <rect x="3.5" y="5.5" width="17" height="13" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
          <path d="M4.5 7l7.5 6 7.5-6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "rss":
      return (
        <svg {...props}>
          <circle cx="6.2" cy="17.8" r="1.5" fill="currentColor" />
          <path d="M4.5 11.5a8 8 0 018 8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M4.5 6.5a13 13 0 0113 13" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    default:
      return null;
  }
}
