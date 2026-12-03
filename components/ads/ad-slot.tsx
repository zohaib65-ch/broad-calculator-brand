"use client";

import { useEffect, useRef } from "react";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

/**
 * A responsive AdSense unit. Renders nothing unless both the AdSense client ID
 * (NEXT_PUBLIC_ADSENSE_CLIENT_ID) and this unit's slot ID are configured.
 * Only place it between content sections, never next to calculator inputs or results.
 */
export function AdSlot({ slot, className }: { slot: string; className?: string }) {
  const clientId = siteConfig.ads.clientId;
  const requested = useRef(false);
  const enabled = Boolean(clientId && slot);

  useEffect(() => {
    if (!enabled || requested.current) return;
    requested.current = true;
    try {
      (window.adsbygoogle = window.adsbygoogle ?? []).push({});
    } catch {
      // Ad blockers or a missing script must never break the page.
    }
  }, [enabled]);

  if (!enabled) return null;

  return (
    <aside aria-label="Advertisement" className={cn("mx-auto my-8 w-full max-w-6xl px-4 sm:px-6 lg:px-8", className)}>
      <p className="mb-1 text-center text-xs text-muted-foreground">Advertisement</p>
      <ins
        className="adsbygoogle block min-h-[100px]"
        data-ad-client={clientId}
        data-ad-slot={slot}
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
    </aside>
  );
}
