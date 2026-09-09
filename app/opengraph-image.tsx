import { ImageResponse } from "next/og";
import { siteConfig } from "@/data/site.config";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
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
          fontFamily: "serif",
        }}
      >
        <div style={{ display: "flex", fontSize: 22, color: "#c68b4f", letterSpacing: 2 }}>
          RAYMOND NICHOLAS
        </div>
        <div style={{ display: "flex", fontSize: 56, marginTop: 24, lineHeight: 1.2 }}>
          {siteConfig.identity}
        </div>
        <div style={{ display: "flex", fontSize: 26, marginTop: 28, color: "#9a9a9f" }}>
          {siteConfig.tagline}
        </div>
      </div>
    ),
    { ...size }
  );
}
