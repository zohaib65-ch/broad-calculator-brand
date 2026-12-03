import { siteConfig } from "@/config/site";

/**
 * Geometric brand mark: a circle, rounded square and triangle overlapping.
 * Uses plain SVG attributes (no classes) so it also renders inside
 * next/og ImageResponse (favicon, apple icon, OG image).
 */
export function LogoMark({ size = 32, title }: { size?: number; title?: string }) {
  const { tomato, saffron, basil } = siteConfig.colors;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      <rect x="16" y="3" width="21" height="21" rx="5.5" fill={saffron} />
      <circle cx="14" cy="17" r="11.5" fill={tomato} fillOpacity="0.94" />
      <path d="M27.4 19.2a1.6 1.6 0 0 1 2.8 0l8.3 14.6a1.6 1.6 0 0 1-1.4 2.4H20.5a1.6 1.6 0 0 1-1.4-2.4z" fill={basil} fillOpacity="0.94" />
    </svg>
  );
}
