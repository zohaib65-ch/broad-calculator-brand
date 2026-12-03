import { ImageResponse } from "next/og";
import { LogoMark } from "@/components/brand/logo-mark";
import { siteConfig } from "@/config/site";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: siteConfig.colors.background,
          borderRadius: 8,
        }}
      >
        <LogoMark size={28} />
      </div>
    ),
    size,
  );
}
