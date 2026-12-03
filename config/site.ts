/**
 * Central brand & site configuration.
 * Change the brand name, tagline, colours or contact details here only.
 */

const rawSiteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const siteConfig = {
  name: "Shapes Calculator",
  /** Two-part wordmark used by the logo: first part bold, second part medium/muted. */
  wordmark: { primary: "Shapes", secondary: "Calculator" },
  tagline: "Smart calculators for everyday shapes, sizes and servings.",
  description:
    "Free, easy-to-use calculators for pizza and party planning. Work out how many pizzas you need, how many slices to expect and how much food to order for any group.",
  /** Canonical site origin, without a trailing slash. Set via NEXT_PUBLIC_SITE_URL. */
  url: rawSiteUrl.replace(/\/+$/, ""),
  locale: "en_US",
  language: "en",
  /** Public contact address shown on the contact and legal pages. Replace before launch. */
  contactEmail: "hello@example.com",
  /**
   * Palette. `primary` is the AA-accessible tomato for buttons and links
   * (white on #EA580C fails AA at 16px); `tomato` is used for focus rings and
   * the selected outline. Basil only marks leftovers; saffron only appears in
   * the pizza size circles.
   */
  colors: {
    primary: "#C2410C",
    primaryHover: "#9A3412",
    primaryForeground: "#FFFFFF",
    tomato: "#EA580C",
    basil: "#15803D",
    saffron: "#F5B82E",
    foreground: "#1C1917",
    body: "#44403C",
    mutedForeground: "#6B6560",
    background: "#FFFFFF",
    subtle: "#FAF9F7",
    border: "#E7E5E4",
    input: "#D6D3D1",
    destructive: "#B91C1C",
  },
  ads: {
    /** Google AdSense publisher ID, e.g. "ca-pub-1234567890123456". Empty = ads disabled. */
    clientId: process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID ?? "",
    /**
     * Ad unit IDs from your AdSense account. A slot only renders when both the
     * client ID and its unit ID are set. Placements are never next to the calculator.
     */
    slots: {
      homeAfterHowItWorks: "",
      homeAfterGuide: "",
      calculatorPageContent: "",
    },
  },
} as const;

export type SiteConfig = typeof siteConfig;
