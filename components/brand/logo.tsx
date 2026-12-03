import Link from "next/link";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";
import { LogoMark } from "./logo-mark";

/** Brand logo: geometric mark + two-part wordmark. Every logo on the site goes through this component. */
export function Logo({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      aria-label={`${siteConfig.name} home`}
      className={cn(
        "inline-flex min-h-11 items-center gap-2 rounded-md text-[1.0625rem] tracking-tight outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
        className,
      )}
    >
      <LogoMark size={24} />
      <span className="leading-none">
        <span className="font-semibold text-foreground">{siteConfig.wordmark.primary}</span>
        <span className="text-muted-foreground">{siteConfig.wordmark.secondary}</span>
      </span>
    </Link>
  );
}
