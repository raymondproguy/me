import { ImageResponse } from "next/og";

export function renderArticleOgImage({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
}) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          backgroundColor: "#0a0a0b",
          color: "#e9e8e6",
        }}
      >
        <div style={{ display: "flex", fontSize: 22, color: "#c68b4f", letterSpacing: 2 }}>
          {eyebrow.toUpperCase()}
        </div>
        <div style={{ display: "flex", fontSize: 52, marginTop: 24, lineHeight: 1.25, fontFamily: "serif" }}>
          {title}
        </div>
        {subtitle && (
          <div style={{ display: "flex", fontSize: 24, marginTop: 28, color: "#9a9a9f" }}>{subtitle}</div>
        )}
        <div style={{ display: "flex", fontSize: 20, marginTop: "auto", color: "#6b6b70" }}>Raymond Nicholas</div>
      </div>
    ),
    { width: 1200, height: 630 }
  );
}
