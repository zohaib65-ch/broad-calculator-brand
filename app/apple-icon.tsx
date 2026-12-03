import { ImageResponse } from "next/og";
import { LogoMark } from "@/components/brand/logo-mark";
import { siteConfig } from "@/config/site";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: siteConfig.colors.subtle,
        }}
      >
        <LogoMark size={124} />
      </div>
    ),
    size,
  );
}
