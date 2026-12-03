import { cn } from "@/lib/utils";

/** Plain bordered note for a practical tip. */
export function ProTip({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <aside className={cn("max-w-[42rem] rounded-lg border p-4", className)}>
      <p className="text-sm font-semibold text-foreground">Pro tip</p>
      <p className="mt-1 text-base leading-7 text-body">{children}</p>
    </aside>
  );
}
