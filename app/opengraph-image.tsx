import { ImageResponse } from "next/og";
import { LogoMark } from "@/components/brand/logo-mark";
import { siteConfig } from "@/config/site";

export const alt = `${siteConfig.name}: ${siteConfig.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  const { colors, wordmark } = siteConfig;
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 80,
          background: colors.background,
          color: colors.foreground,
          fontFamily: "sans-serif",
          borderBottom: `12px solid ${colors.primary}`,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <LogoMark size={64} />
          <div style={{ display: "flex", fontSize: 40, letterSpacing: -1 }}>
            <span style={{ fontWeight: 700 }}>{wordmark.primary}</span>
            <span style={{ fontWeight: 500, color: colors.mutedForeground }}>{wordmark.secondary}</span>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 80, fontWeight: 700, lineHeight: 1.05, letterSpacing: -3 }}>
            How many pizzas do you need?
          </div>
          <div style={{ marginTop: 24, fontSize: 32, color: colors.mutedForeground }}>{siteConfig.tagline}</div>
        </div>
      </div>
    ),
    size,
  );
}
