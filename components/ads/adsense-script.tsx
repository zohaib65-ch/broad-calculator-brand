import Script from "next/script";
import { siteConfig } from "@/config/site";

/** Loads the AdSense library only when NEXT_PUBLIC_ADSENSE_CLIENT_ID is set. */
export function AdSenseScript() {
  const clientId = siteConfig.ads.clientId;
  if (!clientId) return null;
  return (
    <Script
      id="adsense-script"
      async
      strategy="afterInteractive"
      crossOrigin="anonymous"
      src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${encodeURIComponent(clientId)}`}
    />
  );
}
